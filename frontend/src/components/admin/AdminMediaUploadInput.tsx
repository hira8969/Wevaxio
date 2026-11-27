import React, { useState } from 'react';
import { Loader2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiErrorMessage, resolveMediaUrl } from '@/lib/api';
import type { MediaAssetItem } from '@/types/cms';

interface AdminMediaUploadInputProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  category?: 'general' | 'portfolio' | 'blog' | 'service' | 'seo' | 'website';
}

export function AdminMediaUploadInput({
  label,
  value,
  onChange,
  category = 'general',
}: AdminMediaUploadInputProps) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', category);
      formData.append('altText', file.name);
      const res = await api.post<{ data: MediaAssetItem }>('/admin/media', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange(res.data.data.url);
      toast.success('Image uploaded');
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Failed to upload image'));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-wvx-secondary">{label}</label>
      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/media/... or https://..."
          className="flex-1 min-w-[200px] rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text focus:border-wvx-accent focus:outline-none"
        />
        <label className="wvx-btn-secondary inline-flex cursor-pointer items-center gap-2 px-4 py-2 text-xs font-medium">
          {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5 text-wvx-accent" />}
          <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml,image/avif"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </div>
      {value && (
        <div className="mt-1 flex items-center gap-3">
          <img
            src={resolveMediaUrl(value)}
            alt="Preview"
            className="h-14 w-24 rounded-lg object-cover border border-wvx-border bg-wvx-canvas"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-xs text-red-700 hover:underline"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

