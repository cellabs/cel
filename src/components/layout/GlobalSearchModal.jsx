"use client";

import SearchModal from "@/components/ui/SearchModal";

export default function GlobalSearchModal({ isOpen, onClose }) {
  return <SearchModal isOpen={isOpen} onClose={onClose} />;
}
