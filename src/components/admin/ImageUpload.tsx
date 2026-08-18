'use client';

import { CldUploadWidget } from 'next-cloudinary';
import { UploadCloud, X } from 'lucide-react';
import Image from 'next/image';

interface ImageUploadProps {
  value: string[];
  onChange: (value: string[]) => void;
  onRemove: (url: string) => void;
}

export function ImageUpload({ value, onChange, onRemove }: ImageUploadProps) {
  const onUpload = (result: { info?: string | { secure_url?: string } }) => {
    if (result.info && typeof result.info === 'object' && result.info.secure_url) {
      onChange([...value, result.info.secure_url]);
    }
  };

  return (
    <div>
      <div className="mb-4 flex items-center gap-4 flex-wrap">
        {value.map((url) => (
          <div key={url} className="relative w-[200px] h-[200px] rounded-md overflow-hidden border">
            <div className="z-10 absolute top-2 right-2">
              <button 
                type="button" 
                onClick={() => onRemove(url)}
                className="bg-red-500 p-1.5 rounded-md text-white hover:bg-red-600 transition shadow-sm"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <Image
              fill
              className="object-cover"
              alt="Image"
              src={url}
            />
          </div>
        ))}
      </div>
      
      <CldUploadWidget 
        uploadPreset="commerce-craft" 
        options={{
          maxFileSize: 5000000, // 5MB max file size
          clientAllowedFormats: ['png', 'jpeg', 'jpg', 'webp', 'avif'],
          maxImageFileSize: 5000000,
          sources: ['local', 'url', 'camera'],
        }}
        onSuccess={onUpload}
      >
        {({ open }) => {
          const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault();
            open();
          };

          return (
            <button 
              type="button" 
              onClick={onClick}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-700 transition-colors text-sm font-medium"
            >
              <UploadCloud className="h-4 w-4" />
              Upload an Image
            </button>
          );
        }}
      </CldUploadWidget>
    </div>
  );
}
