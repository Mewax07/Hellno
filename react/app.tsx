import React, { useState } from "react";
import { FileJson, Binary, Search, Download, Code } from "lucide-react";

// ==================== QOBJECT LIBRARY ====================

interface QObjectHeader {
    magic: string;
    version: number;
    flags: number;
}

interface DictionaryPool {
    count: number;
    values: Map<number, string>;
    reverseMap: Map<string, number>;
}

interface MerkleNode {
    hash: string;
    data: Record<string, number>;
}

interface ColumnStorage {
    name: string;
    columns: Map<string, number[]>;
}

interface IndexTable {
    map: Map<string, string>;
}

class QObject {
    private header: QObjectHeader;
    private dictionary: DictionaryPool;
    private merkleNodes: Map<string, MerkleNode>;
    private columnStorage: ColumnStorage;
    private indexTable: IndexTable;
    private nextDictId: number = 1;

    constructor() {
        this.header = { magic: "QOBJ", version: 1, flags: 0 };
        this.dictionary = {
            count: 0,
            values: new Map(),
            reverseMap: new Map(),
        };
        this.merkleNodes = new Map();
        this.columnStorage = { name: "users", columns: new Map() };
        this.indexTable = { map: new Map() };
    }

    private addToDictionary(value: string): number {
        if (this.dictionary.reverseMap.has(value)) {
            return this.dictionary.reverseMap.get(value)!;
        }
        const id = this.nextDictId++;
        this.dictionary.values.set(id, value);
        this.dictionary.reverseMap.set(value, id);
        this.dictionary.count++;
        return id;
    }

    private createMerkleHash(obj: Record<string, number>): string {
        const keys = Object.keys(obj).sort();
        const values = keys.map((k) => obj[k]).join(",");
        const hashInput = `object:${keys.join(",")}:${values}`;
        return this.simpleHash(hashInput);
    }

    private simpleHash(str: string): string {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = (hash << 5) - hash + char;
            hash = hash & hash;
        }
        return `h${Math.abs(hash).toString(16)}`;
    }

    encode(jsonData: any[]): void {
        const keys: number[] = [];
        const hashes: string[] = [];
        const emailIds: number[] = [];
        const usernameIds: number[] = [];

        jsonData.forEach((item) => {
            const [key, value] = Object.entries(item)[0] as [string, any];

            const keyId = this.addToDictionary(key);
            keys.push(keyId);

            const emailId = this.addToDictionary(value.email);
            const usernameId = this.addToDictionary(value.username);

            emailIds.push(emailId);
            usernameIds.push(usernameId);

            const nodeData = {
                [this.addToDictionary("email")]: emailId,
                [this.addToDictionary("username")]: usernameId,
            };
            const hash = this.createMerkleHash(nodeData);
            this.merkleNodes.set(hash, { hash, data: nodeData });
            hashes.push(hash);

            this.indexTable.map.set(key, hash);
        });

        this.columnStorage.columns.set("keys", keys);
        this.columnStorage.columns.set(
            "hashes",
            hashes.map((h) => this.addToDictionary(h))
        );
        this.columnStorage.columns.set("email", emailIds);
        this.columnStorage.columns.set("username", usernameIds);
    }

    search(key: string): any | null {
        const hash = this.indexTable.map.get(key);
        if (!hash) return null;

        const node = this.merkleNodes.get(hash);
        if (!node) return null;

        const result: any = {};
        for (const [fieldId, valueId] of Object.entries(node.data)) {
            const fieldName = this.dictionary.values.get(parseInt(fieldId));
            const value = this.dictionary.values.get(valueId);
            if (fieldName && value) {
                result[fieldName] = value;
            }
        }
        return result;
    }

    decode(): any[] {
        const keys = this.columnStorage.columns.get("keys") || [];
        const emailIds = this.columnStorage.columns.get("email") || [];
        const usernameIds = this.columnStorage.columns.get("username") || [];

        return keys.map((keyId, index) => {
            const key = this.dictionary.values.get(keyId);
            const email = this.dictionary.values.get(emailIds[index]);
            const username = this.dictionary.values.get(usernameIds[index]);

            return {
                [key!]: {
                    email,
                    username,
                },
            };
        });
    }

    serialize(): string {
        return JSON.stringify({
            header: this.header,
            dictionary: Array.from(this.dictionary.values.entries()),
            merkleNodes: Array.from(this.merkleNodes.entries()).map(
                ([hash, node]) => ({
                    hash,
                    data: node.data,
                })
            ),
            columns: Object.fromEntries(this.columnStorage.columns),
            index: Object.fromEntries(this.indexTable.map),
        });
    }

    static deserialize(qobjString: string): QObject {
        const data = JSON.parse(qobjString);
        const qobj = new QObject();

        qobj.header = data.header;
        qobj.dictionary.values = new Map(data.dictionary);
        qobj.dictionary.count = data.dictionary.length;

        data.dictionary.forEach(([id, value]: [number, string]) => {
            qobj.dictionary.reverseMap.set(value, id);
        });

        qobj.nextDictId =
            Math.max(...Array.from(qobj.dictionary.values.keys())) + 1;

        data.merkleNodes.forEach((node: any) => {
            qobj.merkleNodes.set(node.hash, {
                hash: node.hash,
                data: node.data,
            });
        });

        Object.entries(data.columns).forEach(([name, values]) => {
            qobj.columnStorage.columns.set(name, values as number[]);
        });

        qobj.indexTable.map = new Map(Object.entries(data.index));

        return qobj;
    }

    getStats() {
        const jsonSize = JSON.stringify(this.decode()).length;
        const qobjSize = this.serialize().length;

        return {
            dictionarySize: this.dictionary.count,
            merkleNodesCount: this.merkleNodes.size,
            columnsCount: this.columnStorage.columns.size,
            indexSize: this.indexTable.map.size,
            estimatedJsonSize: jsonSize,
            estimatedQObjSize: qobjSize,
            compressionRatio: ((1 - qobjSize / jsonSize) * 100).toFixed(1),
        };
    }

    inspect() {
        return {
            header: this.header,
            dictionary: Array.from(this.dictionary.values.entries()),
            merkleNodes: Array.from(this.merkleNodes.entries()),
            columns: Object.fromEntries(this.columnStorage.columns),
            index: Object.fromEntries(this.indexTable.map),
        };
    }
}

// ==================== REACT DEMO ====================

export default function QObjectDemo() {
    const [input, setInput] = useState(`[
  {
    "user1": {
      "email": "user1@exemple.com",
      "username": "user1"
    }
  },
  {
    "user2": {
      "email": "user2@exemple.com",
      "username": "user2"
    }
  },
  {
    "aurk": {
      "email": "aurk@exemple.com",
      "username": "aurk le best"
    }
  },
  {
    "zoulou_awkijd": {
      "email": "audi@gmail.com",
      "username": "Zoulou19_power"
    }
  }
]`);
    const [qobj, setQobj] = useState<QObject | null>(null);
    const [searchKey, setSearchKey] = useState("");
    const [searchResult, setSearchResult] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<
        "stats" | "dictionary" | "merkle" | "columns" | "index" | "usage"
    >("stats");

    const handleEncode = () => {
        try {
            const data = JSON.parse(input);
            const obj = new QObject();
            obj.encode(data);
            setQobj(obj);
            setSearchResult(null);
        } catch (e) {
            alert("JSON invalide: " + e);
        }
    };

    const handleSearch = () => {
        if (!qobj || !searchKey) return;
        const result = qobj.search(searchKey);
        setSearchResult(result);
    };

    const downloadQObjFile = () => {
        if (!qobj) return;
        const content = qobj.serialize();
        const blob = new Blob([content], { type: "application/octet-stream" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "data.qobj";
        a.click();
        URL.revokeObjectURL(url);
    };

    const downloadLibrary = () => {
        const libraryCode = `// QObject Library v1.0.0
// Format de fichier optimisé avec superposition de données

export class QObject {
  private header: any;
  private dictionary: any;
  private merkleNodes: Map<string, any>;
  private columnStorage: any;
  private indexTable: any;
  private nextDictId: number = 1;

  constructor() {
    this.header = { magic: 'QOBJ', version: 1, flags: 0 };
    this.dictionary = { count: 0, values: new Map(), reverseMap: new Map() };
    this.merkleNodes = new Map();
    this.columnStorage = { name: 'users', columns: new Map() };
    this.indexTable = { map: new Map() };
  }

  private addToDictionary(value: string): number {
    if (this.dictionary.reverseMap.has(value)) {
      return this.dictionary.reverseMap.get(value);
    }
    const id = this.nextDictId++;
    this.dictionary.values.set(id, value);
    this.dictionary.reverseMap.set(value, id);
    this.dictionary.count++;
    return id;
  }

  private createMerkleHash(obj: Record<string, number>): string {
    const keys = Object.keys(obj).sort();
    const values = keys.map(k => obj[k]).join(',');
    const hashInput = \`object:\${keys.join(',')}: \${values}\`;
    return this.simpleHash(hashInput);
  }

  private simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return \`h\${Math.abs(hash).toString(16)}\`;
  }

  encode(jsonData: any[]): void {
    const keys: number[] = [];
    const hashes: string[] = [];
    const emailIds: number[] = [];
    const usernameIds: number[] = [];

    jsonData.forEach(item => {
      const [key, value] = Object.entries(item)[0];
      
      const keyId = this.addToDictionary(key);
      keys.push(keyId);

      const emailId = this.addToDictionary(value.email);
      const usernameId = this.addToDictionary(value.username);
      
      emailIds.push(emailId);
      usernameIds.push(usernameId);

      const nodeData = {
        [this.addToDictionary('email')]: emailId,
        [this.addToDictionary('username')]: usernameId
      };
      const hash = this.createMerkleHash(nodeData);
      this.merkleNodes.set(hash, { hash, data: nodeData });
      hashes.push(hash);

      this.indexTable.map.set(key, hash);
    });

    this.columnStorage.columns.set('keys', keys);
    this.columnStorage.columns.set('hashes', hashes.map(h => this.addToDictionary(h)));
    this.columnStorage.columns.set('email', emailIds);
    this.columnStorage.columns.set('username', usernameIds);
  }

  search(key: string): any | null {
    const hash = this.indexTable.map.get(key);
    if (!hash) return null;

    const node = this.merkleNodes.get(hash);
    if (!node) return null;

    const result: any = {};
    for (const [fieldId, valueId] of Object.entries(node.data)) {
      const fieldName = this.dictionary.values.get(parseInt(fieldId));
      const value = this.dictionary.values.get(valueId);
      if (fieldName && value) {
        result[fieldName] = value;
      }
    }
    return result;
  }

  decode(): any[] {
    const keys = this.columnStorage.columns.get('keys') || [];
    const emailIds = this.columnStorage.columns.get('email') || [];
    const usernameIds = this.columnStorage.columns.get('username') || [];

    return keys.map((keyId, index) => {
      const key = this.dictionary.values.get(keyId);
      const email = this.dictionary.values.get(emailIds[index]);
      const username = this.dictionary.values.get(usernameIds[index]);
      
      return {
        [key]: {
          email,
          username
        }
      };
    });
  }

  serialize(): string {
    return JSON.stringify({
      header: this.header,
      dictionary: Array.from(this.dictionary.values.entries()),
      merkleNodes: Array.from(this.merkleNodes.entries()).map(([hash, node]) => ({
        hash,
        data: node.data
      })),
      columns: Object.fromEntries(this.columnStorage.columns),
      index: Object.fromEntries(this.indexTable.map)
    });
  }

  static deserialize(qobjString: string): QObject {
    const data = JSON.parse(qobjString);
    const qobj = new QObject();
    
    qobj.header = data.header;
    qobj.dictionary.values = new Map(data.dictionary);
    qobj.dictionary.count = data.dictionary.length;
    
    data.dictionary.forEach(([id, value]) => {
      qobj.dictionary.reverseMap.set(value, id);
    });
    
    qobj.nextDictId = Math.max(...Array.from(qobj.dictionary.values.keys())) + 1;
    
    data.merkleNodes.forEach((node) => {
      qobj.merkleNodes.set(node.hash, { hash: node.hash, data: node.data });
    });
    
    Object.entries(data.columns).forEach(([name, values]) => {
      qobj.columnStorage.columns.set(name, values);
    });
    
    qobj.indexTable.map = new Map(Object.entries(data.index));
    
    return qobj;
  }

  getStats() {
    const jsonSize = JSON.stringify(this.decode()).length;
    const qobjSize = this.serialize().length;
    
    return {
      dictionarySize: this.dictionary.count,
      merkleNodesCount: this.merkleNodes.size,
      columnsCount: this.columnStorage.columns.size,
      indexSize: this.indexTable.map.size,
      estimatedJsonSize: jsonSize,
      estimatedQObjSize: qobjSize,
      compressionRatio: ((1 - qobjSize / jsonSize) * 100).toFixed(1)
    };
  }
}

// === EXEMPLE D'UTILISATION ===
/*
const data = [
  { "user1": { "email": "u1@ex.com", "username": "user1" } },
  { "user2": { "email": "u2@ex.com", "username": "user2" } }
];

const qobj = new QObject();
qobj.encode(data);

// Sauvegarder
const content = qobj.serialize();
fs.writeFileSync('data.qobj', content);

// Charger
const loaded = QObject.deserialize(content);
const user = loaded.search('user1');
console.log(user);
*/
`;

        const blob = new Blob([libraryCode], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "qobject.ts";
        a.click();
        URL.revokeObjectURL(url);
    };

    const renderTabContent = () => {
        if (!qobj && activeTab !== "usage") return null;

        if (activeTab === "usage") {
            return (
                <div className="space-y-4 text-sm">
                    <div className="bg-gray-900 text-green-400 p-4 rounded font-mono overflow-x-auto text-xs">
                        <pre>{`// 1. Créer et encoder
const qobj = new QObject();
qobj.encode(jsonData);

// 2. Sauvegarder
const content = qobj.serialize();
fs.writeFileSync('data.qobj', content);

// 3. Charger
const loaded = QObject.deserialize(content);

// 4. Recherche O(1)
const user = loaded.search('user1');

// 5. Décoder en JSON
const json = loaded.decode();`}</pre>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold text-gray-800">
                            🎯 Fonctionnalités
                        </h3>
                        <ul className="space-y-1 text-gray-700 text-xs">
                            <li>✅ Recherche O(1) par clé</li>
                            <li>✅ Compression automatique</li>
                            <li>✅ Merkle Tree intégré</li>
                            <li>✅ Columnar storage</li>
                            <li>✅ Serialize/Deserialize</li>
                        </ul>
                    </div>
                </div>
            );
        }

        const inspection = qobj!.inspect();
        const stats = qobj!.getStats();

        switch (activeTab) {
            case "stats":
                return (
                    <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-blue-50 p-4 rounded">
                                <div className="text-sm text-gray-600">
                                    Taille JSON
                                </div>
                                <div className="text-2xl font-bold text-blue-600">
                                    {stats.estimatedJsonSize} bytes
                                </div>
                            </div>
                            <div className="bg-green-50 p-4 rounded">
                                <div className="text-sm text-gray-600">
                                    Taille QObj
                                </div>
                                <div className="text-2xl font-bold text-green-600">
                                    {stats.estimatedQObjSize} bytes
                                </div>
                            </div>
                        </div>
                        <div className="bg-purple-50 p-4 rounded">
                            <div className="text-sm text-gray-600">
                                Compression
                            </div>
                            <div className="text-3xl font-bold text-purple-600">
                                {stats.compressionRatio}%
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>Dictionary: {stats.dictionarySize}</div>
                            <div>Merkle: {stats.merkleNodesCount}</div>
                            <div>Colonnes: {stats.columnsCount}</div>
                            <div>Index: {stats.indexSize}</div>
                        </div>
                    </div>
                );

            case "dictionary":
                return (
                    <div className="space-y-1 text-xs font-mono max-h-96 overflow-y-auto">
                        {inspection.dictionary.map(([id, value]) => (
                            <div key={id} className="flex gap-2">
                                <span className="text-gray-500">[{id}]</span>
                                <span className="text-green-700">
                                    "{value}"
                                </span>
                            </div>
                        ))}
                    </div>
                );

            case "merkle":
                return (
                    <div className="space-y-2 text-xs font-mono max-h-96 overflow-y-auto">
                        {inspection.merkleNodes.map(([hash, node]) => (
                            <div
                                key={hash}
                                className="border-l-2 border-blue-400 pl-2"
                            >
                                <div className="text-blue-600 font-bold">
                                    {hash}
                                </div>
                                <div className="text-gray-600 text-xs">
                                    {JSON.stringify(node.data)}
                                </div>
                            </div>
                        ))}
                    </div>
                );

            case "columns":
                return (
                    <div className="space-y-2 text-xs font-mono">
                        {Object.entries(inspection.columns).map(
                            ([name, values]) => (
                                <div key={name}>
                                    <div className="font-bold text-purple-600">
                                        users.{name}
                                    </div>
                                    <div className="text-gray-700 ml-2">
                                        [{(values as number[]).join(", ")}]
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                );

            case "index":
                return (
                    <div className="space-y-1 text-xs font-mono max-h-96 overflow-y-auto">
                        {Object.entries(inspection.index).map(([key, hash]) => (
                            <div key={key} className="flex gap-2">
                                <span className="text-orange-600">"{key}"</span>
                                <span className="text-gray-400">→</span>
                                <span className="text-blue-600">{hash}</span>
                            </div>
                        ))}
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-bold text-gray-800">
                        QObject Format
                    </h1>
                    <p className="text-gray-600">
                        Format optimisé avec superposition de données
                    </p>

                    <div className="flex gap-3 justify-center pt-2 flex-wrap">
                        <button
                            onClick={downloadLibrary}
                            className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            Télécharger qobject.ts
                        </button>
                        {qobj && (
                            <button
                                onClick={downloadQObjFile}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition flex items-center gap-2"
                            >
                                <Download className="w-4 h-4" />
                                Télécharger data.qobj
                            </button>
                        )}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
                        <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                            <FileJson className="w-5 h-5" />
                            Données JSON
                        </div>
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="w-full h-96 p-3 border rounded font-mono text-sm"
                        />
                        <button
                            onClick={handleEncode}
                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                        >
                            <Binary className="w-5 h-5" />
                            Encoder en QObject
                        </button>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
                        <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                            <Code className="w-5 h-5" />
                            Structure QObject
                        </div>

                        <div className="flex gap-2 flex-wrap">
                            {(
                                [
                                    "usage",
                                    "stats",
                                    "dictionary",
                                    "merkle",
                                    "columns",
                                    "index",
                                ] as const
                            ).map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-3 py-1.5 rounded text-xs font-medium transition ${
                                        activeTab === tab
                                            ? "bg-blue-600 text-white"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                    }`}
                                >
                                    {tab === "usage"
                                        ? "📖"
                                        : tab.charAt(0).toUpperCase() +
                                          tab.slice(1)}
                                </button>
                            ))}
                        </div>

                        <div className="bg-gray-50 rounded-lg p-4 min-h-[320px] max-h-[400px] overflow-y-auto">
                            {renderTabContent()}
                        </div>
                    </div>
                </div>

                {qobj && (
                    <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
                        <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                            <Search className="w-5 h-5" />
                            Recherche rapide O(1)
                        </div>

                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={searchKey}
                                onChange={(e) => setSearchKey(e.target.value)}
                                placeholder="ex: user1, aurk..."
                                className="flex-1 px-4 py-2 border rounded-lg"
                                onKeyPress={(e) =>
                                    e.key === "Enter" && handleSearch()
                                }
                            />
                            <button
                                onClick={handleSearch}
                                className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
                            >
                                Rechercher
                            </button>
                        </div>

                        {searchResult && (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <div className="font-semibold text-green-800 mb-2">
                                    Résultat:
                                </div>
                                <pre className="text-sm text-gray-700">
                                    {JSON.stringify(searchResult, null, 2)}
                                </pre>
                            </div>
                        )}

                        {searchResult === null && searchKey && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                                Aucun résultat pour "{searchKey}"
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
