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
      <DialogContent className="w-[95%] max-w-2xl p-10">
        <DialogHeader className="space-y-4">
          <DialogTitle className="text-3xl md:text-4xl font-bold">
            Promoción especial
          </DialogTitle>

          <DialogDescription className="text-lg md:text-xl leading-relaxed">
            Aprovecha <b>domicilio gratis</b> por compras superiores a{" "}
            <b>200.000 COP</b>.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-6">
          <DialogClose asChild>
            <Button variant="outline" className="text-base px-6 py-3">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
