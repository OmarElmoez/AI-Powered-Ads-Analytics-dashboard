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
    setPreviewUrl(null)
  }

  const getFileSize = (size: number) => {
    return (size / 1024).toFixed(1) + " KB"
  }


  return (
    <div className="w-full flex flex-col gap-4">
      <label
        htmlFor="file-upload"
        className="flex flex-col items-center justify-center gap-2 w-full p-6 border-2 border-dashed  rounded-xl cursor-pointer transition duration-150"
      >
        <Upload className="mb-4 " />
        <p className="text-lg font-medium ">
          Upload your logo
        </p>
        <p className="text-base">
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
        !previewUrl ? <p className="text-sm font-medium text-sub-heading">Only .jpg, .png, and .svg files are supported.</p> :
          <div className="p-4 flex items-center justify-between gap-4 shadow-sm rounded-xl border">
            <div className="flex items-center gap-3">
              {previewUrl && <img src={previewUrl} alt="upload" className="w-11 h-11" />}
              <div className="flex flex-col">
                <h3
                  className="md:text-base text-sm font-semibold text-main-heading"> {value && value?.name?.length > 20 ? value?.name?.slice(
                    0, 20) + '...' : value?.name}</h3>
                <p className="text-sm text-gray-400">{getFileSize(value?.size || 0)}</p>
              </div>
            </div>
            <Button variant="ghost" className="rounded-full" onClick={handleRemoveFile}>
              <X />
            </Button>
          </div>
      }
    </div>
  )
}
export default FileUpload