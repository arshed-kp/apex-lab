import { Header } from "@/components/Header";

export default function Loading() {
  return (
    <>
      <Header title="Product details" showBack />
      <main className="min-h-screen bg-surface px-margin-mobile pb-52 pt-24 text-on-surface lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="h-4 w-48 animate-pulse rounded bg-surface-container-high" />
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="aspect-square animate-pulse rounded-2xl bg-surface-container-low sm:aspect-[4/5]" />
            <div className="space-y-4">
              <div className="h-5 w-32 animate-pulse rounded bg-surface-container-high" />
              <div className="h-10 w-full animate-pulse rounded bg-surface-container-high" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-surface-container-high" />
              <div className="h-9 w-40 animate-pulse rounded bg-surface-container-high" />
              <div className="h-20 w-full animate-pulse rounded bg-surface-container-low" />
              <div className="h-14 w-full animate-pulse rounded bg-surface-container-high" />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
