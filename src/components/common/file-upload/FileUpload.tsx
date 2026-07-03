import type { ChangeEvent, JSX } from 'react';
import { useRef, useState } from 'react';

import { useAuth } from '#/context';
import { supabase } from '#/services/supabaseClient';

interface FileUploadProps {
  currentImageUrl?: string | null;
  onUpload: (url: string) => void;
  onRemove?: () => void;
}

/**
 * FileUpload — image upload component for task attachments.
 *
 * Lives in components/common because it could be reused on other pages.
 * Uploads directly to Supabase Storage and returns the public URL.
 * Files are stored under {userId}/{timestamp}-{filename} to avoid collisions.
 */
const FileUpload = ({ currentImageUrl, onUpload, onRemove }: FileUploadProps): JSX.Element => {
  const { user } = useAuth();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user?.id) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Only image files are allowed');
      return;
    }

    // Validate file size (max 5MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setError('Image must be smaller than 5MB');
      return;
    }

    setError(null);
    setIsUploading(true);

    try {
      // Store under userId/timestamp-filename to avoid collisions
      const filePath = `${user.id}/${Date.now()}-${file.name}`;

      const { error: uploadError } = await supabase.storage.from('task-images').upload(filePath, file);

      if (uploadError) throw new Error(uploadError.message);

      // Get the public URL
      const { data } = supabase.storage.from('task-images').getPublicUrl(filePath);

      onUpload(data.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setIsUploading(false);
      // Reset input so same file can be re-selected
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className='space-y-2'>
      <label className='block text-sm font-medium text-slate-700'>Image attachment</label>

      {currentImageUrl ? (
        // Preview current image
        <div className='relative inline-block'>
          <img
            src={currentImageUrl}
            alt='Task attachment'
            className='w-full max-h-48 object-cover rounded-lg border border-slate-200'
          />
          <div className='flex gap-2 mt-2'>
            <button
              type='button'
              onClick={() => inputRef.current?.click()}
              disabled={isUploading}
              className='text-xs text-indigo-600 hover:underline disabled:opacity-50'
            >
              Replace
            </button>
            {onRemove && (
              <button type='button' onClick={onRemove} className='text-xs text-red-600 hover:underline'>
                Remove
              </button>
            )}
          </div>
        </div>
      ) : (
        // Upload area
        <button
          type='button'
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className='w-full border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-indigo-400 hover:bg-indigo-50 transition-colors disabled:opacity-50'
        >
          {isUploading ? (
            <p className='text-sm text-slate-500'>Uploading...</p>
          ) : (
            <>
              <p className='text-sm text-slate-500'>Click to upload an image</p>
              <p className='text-xs text-slate-400 mt-1'>PNG, JPG, GIF up to 5MB</p>
            </>
          )}
        </button>
      )}

      {error && <p className='text-sm text-red-600'>{error}</p>}

      {/* Hidden file input */}
      <input ref={inputRef} type='file' accept='image/*' onChange={handleFileChange} className='hidden' />
    </div>
  );
};

export default FileUpload;
