import { PhotoUploadDropzone } from "@/components/photos/PhotoUploadDropzone";

export default function UploadPage() {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm sm:tracking-[0.25em]">Upload</p>
      <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Add photos to Chroma</h1>
      <p className="mb-6 mt-3 max-w-2xl text-slate-400">Files are processed through the backend, converted into display and thumbnail versions, then stored in Cloudflare R2.</p>
      <PhotoUploadDropzone />
    </div>
  );
}
