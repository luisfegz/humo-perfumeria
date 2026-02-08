"use client";

import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import Image from "next/image";

export default function PopupPromo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const alreadySeen = localStorage.getItem("promo_seen");

    if (!alreadySeen) {
      const timer = setTimeout(() => {
        setOpen(true);
        localStorage.setItem("promo_seen", "true");
      }, 15000);

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-0 overflow-hidden">
        
        {/* Imagen promo */}
        <div className="relative w-full aspect-[2/3]">
          <Image
            src="/promo-popup.png"
            alt="Promoción especial"
            fill
            className="object-contain"
            priority
          />
        </div>

      </DialogContent>
    </Dialog>
  );
}