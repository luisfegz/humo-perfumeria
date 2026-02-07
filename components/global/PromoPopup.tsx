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
        <div className="relative w-auto h-auto">
          <Image
            src="/promo-popup.png" // 👈 pon aquí tu imagen
            alt="Promoción especial"
            fill
            className="object-cover h-[1536px] w-[1024px]"
            priority
          />
        </div>

        {/* Texto opcional debajo */}
        <DialogHeader className="p-6">
          <DialogTitle className="text-2xl md:text-3xl font-bold text-center">
            Promoción especial
          </DialogTitle>
        </DialogHeader>

        {/* X cerrar */}
        <DialogClose className="absolute right-4 top-4 text-white bg-black/60 rounded-full p-1 hover:bg-black">
          promo-popup
        </DialogClose>

      </DialogContent>
    </Dialog>
  );
}