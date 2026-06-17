import { PhotoUploadDropzone } from "@/components/photos/PhotoUploadDropzone";

export default function UploadPage() {
  return (
    <div>
      <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">Upload</p>
      <h1 className="mt-2 text-4xl font-semibold text-white">Add photos to MemoryLine</h1>
      <p className="mb-6 mt-3 max-w-2xl text-slate-400">Files are processed through the backend, converted into display and thumbnail versions, then stored in Cloudflare R2.</p>
      <PhotoUploadDropzone />
    </div>
  );
}
