"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Folder,
  FolderOpen,
  FileCode,
  FileText,
  Lock,
  ChevronRight,
  ChevronDown,
  Terminal,
  Shield,
  ArrowRight,
  Search,
  Copy,
  Check,
  Code,
  Download,
  Eye,
  FolderTree,
  Sparkles,
  ExternalLink
} from "lucide-react";

// Count total files recursively inside a folder node
function countNodeItems(node) {
  let count = node.items ? node.items.length : 0;
  if (node.children) {
    Object.values(node.children).forEach((child) => {
      count += countNodeItems(child);
    });
  }
  return count;
}

// Recursively build tree structure from resource array
function buildTreeFromResources(resources) {
  const root = { name: "root", pathKey: "root", isFolder: true, children: {}, items: [] };

  resources.forEach((res) => {
    const path = res.filePath || `${res.categorySlug || "general"}/${res.id}.md`;
    const parts = path.split("/");

    let current = root;
    let currentPathKey = "";

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isFile = i === parts.length - 1;

      if (isFile) {
        current.items.push({
          ...res,
          fileName: part,
        });
      } else {
        currentPathKey = currentPathKey ? `${currentPathKey}/${part}` : part;
        if (!current.children[part]) {
          current.children[part] = {
            name: part,
            pathKey: currentPathKey,
            isFolder: true,
            children: {},
            items: [],
          };
        }
        current = current.children[part];
      }
    }
  });

  return root;
}

// Get icon by extension
function getFileIcon(fileName, type) {
  if (fileName.endsWith(".py") || fileName.endsWith(".sh") || fileName.endsWith(".ps1")) {
    return <FileCode className="w-4 h-4 text-cyan-400 shrink-0" />;
  }
  if (fileName.endsWith(".json") || fileName.endsWith(".cs")) {
    return <Code className="w-4 h-4 text-purple-400 shrink-0" />;
  }
  if (type === "payload" || type === "wordlist") {
    return <Shield className="w-4 h-4 text-emerald-400 shrink-0" />;
  }
  if (type === "cheatsheet") {
    return <Terminal className="w-4 h-4 text-purple-400 shrink-0" />;
  }
  return <FileText className="w-4 h-4 text-amber-400 shrink-0" />;
}

// Recursive Folder Tree Node Component
function TreeNode({
  node,
  depth = 0,
  openFolders,
  toggleFolder,
  selectedFileId,
  onSelectFile,
}) {
  const childFolderKeys = Object.keys(node.children || {});
  const hasItems = node.items && node.items.length > 0;

  if (depth > 0) {
    const isOpen = openFolders[node.pathKey] ?? true;
    const totalCount = countNodeItems(node);

    return (
      <div className="space-y-1">
        {/* Folder Header */}
        <button
          onClick={() => toggleFolder(node.pathKey)}
          className="w-full flex items-center space-x-2 px-2 py-1.5 rounded-lg hover:bg-slate-800/80 transition-colors text-slate-200 text-left group"
          style={{ paddingLeft: `${Math.max(8, depth * 14)}px` }}
        >
          {isOpen ? (
            <ChevronDown className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          )}
          {isOpen ? (
            <FolderOpen className="w-4 h-4 text-cyan-400 shrink-0" />
          ) : (
            <Folder className="w-4 h-4 text-slate-400 shrink-0" />
          )}
          <span className="font-mono font-bold text-slate-100 text-xs group-hover:text-cyan-300">
            {node.name}/
          </span>
          <span className="text-[10px] font-mono text-slate-500">
            ({totalCount})
          </span>
        </button>

        {/* Folder Content */}
        {isOpen && (
          <div className="space-y-1">
            {childFolderKeys.map((key) => (
              <TreeNode
                key={key}
                node={node.children[key]}
                depth={depth + 1}
                openFolders={openFolders}
                toggleFolder={toggleFolder}
                selectedFileId={selectedFileId}
                onSelectFile={onSelectFile}
              />
            ))}

            {hasItems &&
              node.items.map((item) => {
                const isSelected = selectedFileId === item.id;
                const isPremium = item.access === "Premium";

                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectFile(item)}
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-left font-mono text-xs transition-all ${
                      isSelected
                        ? "bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.15)]"
                        : "hover:bg-slate-800/60 border border-transparent text-slate-300 hover:text-slate-100"
                    }`}
                    style={{ paddingLeft: `${Math.max(16, (depth + 1) * 14)}px` }}
                  >
                    <div className="flex items-center space-x-2 min-w-0 pr-2">
                      {getFileIcon(item.fileName, item.type)}
                      <span className="truncate">{item.fileName}</span>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      {isPremium ? (
                        <span className="flex items-center space-x-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40">
                          <Lock className="w-2.5 h-2.5" />
                          <span>LOCKED</span>
                        </span>
                      ) : (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          FREE
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
          </div>
        )}
      </div>
    );
  }

  // Root Node
  return (
    <div className="space-y-1">
      {childFolderKeys.map((key) => (
        <TreeNode
          key={key}
          node={node.children[key]}
          depth={1}
          openFolders={openFolders}
          toggleFolder={toggleFolder}
          selectedFileId={selectedFileId}
          onSelectFile={onSelectFile}
        />
      ))}

      {hasItems &&
        node.items.map((item) => {
          const isSelected = selectedFileId === item.id;
          const isPremium = item.access === "Premium";

          return (
            <button
              key={item.id}
              onClick={() => onSelectFile(item)}
              className={`w-full flex items-center justify-between p-2 rounded-lg text-left font-mono text-xs transition-all ${
                isSelected
                  ? "bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.15)]"
                  : "hover:bg-slate-800/60 border border-transparent text-slate-300 hover:text-slate-100"
              }`}
            >
              <div className="flex items-center space-x-2 min-w-0 pr-2">
                {getFileIcon(item.fileName, item.type)}
                <span className="truncate">{item.fileName}</span>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {isPremium ? (
                  <span className="flex items-center space-x-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    <Lock className="w-2.5 h-2.5" />
                    <span>LOCKED</span>
                  </span>
                ) : (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    FREE
                  </span>
                )}
              </div>
            </button>
          );
        })}
    </div>
  );
}

export default function FileExplorerView({ resources }) {
  const [treeSearch, setTreeSearch] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFolders, setOpenFolders] = useState({});
  const [selectedFileId, setSelectedFileId] = useState(null);

  // Filter resources if treeSearch is active
  const filteredResources = useMemo(() => {
    if (!treeSearch) return resources;
    const q = treeSearch.toLowerCase();
    return resources.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.filePath.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [resources, treeSearch]);

  const treeData = useMemo(() => {
    return buildTreeFromResources(filteredResources);
  }, [filteredResources]);

  // Derived selected file based on filtered resources and selectedFileId
  const selectedFile = useMemo(() => {
    if (filteredResources.length === 0) return null;
    if (selectedFileId) {
      const found = filteredResources.find((r) => r.id === selectedFileId);
      if (found) return found;
    }
    return filteredResources[0];
  }, [filteredResources, selectedFileId]);

  const toggleFolder = (pathKey) => {
    setOpenFolders((prev) => ({
      ...prev,
      [pathKey]: !(prev[pathKey] ?? true),
    }));
  };

  const expandAll = () => {
    const all = {};
    const traverse = (node) => {
      if (node.pathKey) all[node.pathKey] = true;
      if (node.children) {
        Object.values(node.children).forEach(traverse);
      }
    };
    traverse(treeData);
    setOpenFolders(all);
  };

  const collapseAll = () => {
    const all = {};
    const traverse = (node) => {
      if (node.pathKey) all[node.pathKey] = false;
      if (node.children) {
        Object.values(node.children).forEach(traverse);
      }
    };
    traverse(treeData);
    setOpenFolders(all);
  };

  const copySnippet = () => {
    if (!selectedFile) return;
    const textToCopy = selectedFile.codeSnippet || selectedFile.commandToRun || selectedFile.fullDescription;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl font-mono flex flex-col">
      {/* Top Header Controls Toolbar */}
      <div className="bg-[#0D1117] px-4 py-3 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center space-x-1.5 text-xs font-mono text-cyan-400 font-bold">
            <FolderTree className="w-4 h-4" />
            <span>cyberforge-vault://root/</span>
          </div>
        </div>

        {/* Tree Controls: Search & Expand/Collapse */}
        <div className="flex items-center space-x-3 text-xs">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={treeSearch}
              onChange={(e) => setTreeSearch(e.target.value)}
              placeholder="Filter tree items..."
              className="bg-[#0A0E1A] border border-slate-800 text-slate-200 placeholder-slate-500 rounded-lg pl-8 pr-3 py-1 text-[11px] focus:outline-none focus:border-cyan-500/40 w-40 sm:w-52"
            />
          </div>

          <button
            onClick={expandAll}
            className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 text-[10px]"
          >
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 text-[10px]"
          >
            Collapse
          </button>
        </div>
      </div>

      {/* Main Split Body: Left Tree & Right Code Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
        {/* Left Pane: File Tree Explorer */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-800/80 p-3 bg-[#0A0E1A]/60 max-h-[550px] overflow-y-auto">
          {filteredResources.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              No files matching &quot;{treeSearch}&quot;
            </div>
          ) : (
            <TreeNode
              node={treeData}
              openFolders={openFolders}
              toggleFolder={toggleFolder}
              selectedFileId={selectedFile?.id}
              onSelectFile={(file) => setSelectedFileId(file.id)}
            />
          )}
        </div>

        {/* Right Pane: Live Code & Note Inspector */}
        <div className="lg:col-span-7 bg-[#0D1117] p-5 flex flex-col justify-between space-y-4">
          {selectedFile ? (
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                {/* File Header Bar */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-800">
                  <div>
                    <div className="flex items-center space-x-2 text-[11px] text-cyan-400 font-mono mb-1">
                      <span>{selectedFile.category}</span>
                      <span>•</span>
                      <span>{selectedFile.readingTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-100 font-heading">
                      {selectedFile.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-1">
                      {selectedFile.filePath}
                    </p>
                  </div>

                  <div className="shrink-0">
                    {selectedFile.access === "Premium" ? (
                      <span className="flex items-center space-x-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/40">
                        <Lock className="w-3 h-3 text-purple-400" />
                        <span>PREMIUM</span>
                      </span>
                    ) : (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        FREE
                      </span>
                    )}
                  </div>
                </div>

                {/* Description Overview */}
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {selectedFile.shortDesc}
                </p>

                {/* Code Snippet / Terminal Block */}
                <div className="relative bg-[#070a14] border border-slate-800 rounded-xl p-4 font-mono text-xs overflow-x-auto space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pb-2 border-b border-slate-800/80">
                    <span>TERMINAL / CODE SNIPPET PREVIEW</span>
                    <button
                      onClick={copySnippet}
                      className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Snippet</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="text-cyan-300 whitespace-pre-wrap leading-relaxed">
                    {selectedFile.codeSnippet || selectedFile.commandToRun || "No code snippet preview available for this note."}
                  </pre>
                </div>

                {/* Tags list */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedFile.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Inspector Footer CTA */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">
                  Author: {selectedFile.author}
                </span>

                <Link
                  href={`/vault/${selectedFile.id}`}
                  className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                >
                  <span>Open Full Resource Note</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-3 py-12">
              <FolderTree className="w-10 h-10 text-slate-600" />
              <p className="text-xs text-slate-400">
                Select a file from the explorer tree to inspect code snippets & notes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
