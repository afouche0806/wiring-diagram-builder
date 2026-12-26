import React, { useRef, useState } from 'react';
import { ImagePlus, RotateCcw } from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const MAX_LOGO_SIZE = 480;

const prepareLogo = (file) =>
  new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that image.'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('Could not load that image.'));
      img.onload = () => {
        try {
          const naturalW = img.naturalWidth || 1;
          const naturalH = img.naturalHeight || 1;
          const scale = Math.min(1, MAX_LOGO_SIZE / Math.max(naturalW, naturalH));
          const w = Math.max(1, Math.round(naturalW * scale));
          const h = Math.max(1, Math.round(naturalH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(String(reader.result));
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          const isJpeg = file.type === 'image/jpeg';
          resolve(canvas.toDataURL(isJpeg ? 'image/jpeg' : 'image/png', 0.9));
        } catch {
          resolve(String(reader.result));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

export default function DiagramInfoDialog({ open, onOpenChange, info, onChange }) {
  const fileRef = useRef(null);
  const [error, setError] = useState('');

  const update = (patch) => onChange({ ...info, ...patch });

  const handleLogoFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    try {
      const logo = await prepareLogo(file);
      update({ logo });
    } catch (err) {
      setError(err.message || 'Could not use that image.');
    }
  };

  const logoSrc = info.logo || '/branding/app-icon.png';

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setError('');
        onOpenChange(next);
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Diagram details</DialogTitle>
          <DialogDescription>
            Shown in the footer block at the bottom of the diagram and included when you export PNG or PDF.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-1">
          <div className="space-y-1.5">
            <Label htmlFor="diagram-info">Wiring diagram info</Label>
            <Textarea
              id="diagram-info"
              rows={3}
              value={info.diagramInfo}
              onChange={(e) => update({ diagramInfo: e.target.value })}
              placeholder="e.g. Split-unit installation — 220V, 2 × 12,000 BTU"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="company-name">Company name</Label>
            <Input
              id="company-name"
              value={info.companyName}
              onChange={(e) => update({ companyName: e.target.value })}
              placeholder="Company or installer name"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="company-details">Company details</Label>
            <Textarea
              id="company-details"
              rows={2}
              value={info.companyDetails}
              onChange={(e) => update({ companyDetails: e.target.value })}
              placeholder="Address, registration or other details"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact-no">Contact no.</Label>
            <Input
              id="contact-no"
              type="tel"
              value={info.contactNo}
              onChange={(e) => update({ contactNo: e.target.value })}
              placeholder="e.g. 082 123 4567"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Logo</Label>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white p-1.5">
                <img src={logoSrc} alt="Logo preview" className="max-h-full max-w-full object-contain" />
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleLogoFile}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileRef.current?.click()}
                  className="gap-1.5"
                >
                  <ImagePlus className="h-4 w-4" /> Change logo
                </Button>
                {info.logo && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => update({ logo: '' })}
                    className="gap-1.5"
                  >
                    <RotateCcw className="h-4 w-4" /> Use app logo
                  </Button>
                )}
              </div>
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <p className="text-[11px] text-slate-400">
              PNG, JPG, WebP or SVG. The image is saved with this diagram.
            </p>
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button">Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
