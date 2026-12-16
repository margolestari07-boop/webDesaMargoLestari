"use client";

import { useState } from "react";
import { Button } from "@/components/tailadmin/ui/button";

/**
 * Tombol hapus baris daftar berulang dengan konfirmasi dua langkah di
 * dalam halaman. Menggantikan window.confirm(): dialog bawaan peramban
 * bisa terblokir/ditutup otomatis (mis. di peramban terotomasi) sehingga
 * klik Hapus tampak tidak bereaksi sama sekali.
 *
 * Klik pertama menampilkan pertanyaan konfirmasi beserta tombol
 * "Ya, hapus" dan "Batal"; penghapusan sungguhan baru terjadi setelah
 * "Ya, hapus" diklik, dan tetap harus disimpan lewat tombol simpan form.
 */
export function ConfirmDeleteButton({
  confirmMessage,
  disabled = false,
  onConfirm,
}: {
  /** Pertanyaan konfirmasi, mis. `Hapus item galeri "Judul"?` */
  confirmMessage: string;
  disabled?: boolean;
  onConfirm: () => void;
}) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <Button
        disabled={disabled}
        onClick={() => setConfirming(true)}
        size="sm"
        type="button"
        variant="outline"
      >
        Hapus
      </Button>
    );
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span className="text-sm text-red-600">{confirmMessage}</span>
      <Button
        disabled={disabled}
        onClick={() => {
          setConfirming(false);
          onConfirm();
        }}
        size="sm"
        type="button"
        variant="destructive"
      >
        Ya, hapus
      </Button>
      <Button
        disabled={disabled}
        onClick={() => setConfirming(false)}
        size="sm"
        type="button"
        variant="outline"
      >
        Batal
      </Button>
    </span>
  );
}
