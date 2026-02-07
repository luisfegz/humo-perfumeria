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
      <DialogContent>
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-2xl md:text-3xl font-bold">
            Promoción especial
          </DialogTitle>

          <DialogDescription className="text-lg md:text-xl leading-relaxed">
            Aprovecha <b>domicilio gratis</b> por compras superiores a{" "}
            <b>200.000 COP</b>.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button variant="outline" className="text-base px-6">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}