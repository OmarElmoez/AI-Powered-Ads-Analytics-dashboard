import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from "sonner";

const FileUpload = ({
                       onFileSelect,
                       value
                     }: {
  onFileSelect: (file: File | undefined) => void
  value: File | undefined
}) => {

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!value) return;

    const url = URL.createObjectURL(value);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [value]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const allowedTypes = ["image/jpeg", "image/png", "image/svg+xml"]
      if (!allowedTypes.includes(file.type)) {
        toast.error("Only JPG, PNG, and SVG files are allowed.", {
          position: "top-center",
          duration: 2000,
        })
        e.target.value = ""
        return
      }

      onFileSelect(file)
    }
  }

  const handleRemoveFile = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    onFileSelect(undefined)
  }

  const getFileSize = (size: number) => {
    return (size / 1024).toFixed(1) + " KB"
  }


  return (
    <div className="w-full flex flex-col gap-4">
      <label
        htmlFor="file-upload"
        className="flex flex-col items-center justify-center gap-2 w-full p-6 border-2 border-dashed border-primary-active-buttons rounded-xl cursor-pointer hover:bg-background-icons-selections transition duration-150"
      >
        <Upload className="mb-4 text-primary-active-buttons"/>
        <p className="text-lg font-medium text-black-1">
          Upload your logo
        </p>
        <p className="text-base text-sub-heading">
          (optional)
        </p>
        <input
          id="file-upload"
          type="file"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>
      {
        !value ? <p className="text-sm font-medium text-sub-heading">Only support .jpg, .png and .svg .</p> :
          <div className="p-4 flex items-center justify-between gap-4 shadow-sm rounded-xl border">
            <div className="flex items-center gap-3">
              {previewUrl && <img src={previewUrl} alt="upload" className="w-11 h-11"/>}
              <div className="flex flex-col">
                <h3
                  className="md:text-base text-sm font-semibold text-main-heading">{value?.name?.length > 20 ? value?.name?.slice(
                  0, 20) + '...' : value.name}</h3>
                <p className="text-sm text-gray-400">{getFileSize(value.size)}</p>
              </div>
            </div>
            <Button variant="ghost" className="rounded-full" onClick={handleRemoveFile}>
              <X/>
            </Button>
          </div>
      }
    </div>
  )
}
export default FileUpload