import { notFound } from "next/navigation";
import { carModels } from "@/lib/data";
import DetailClient from "@/app/components/DetailClient";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { RecommendedGrid } from "@/app/components/RecommendedGrid";

export function generateStaticParams() {
  return carModels.map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const model = carModels.find((m) => m.id === id);
  if (!model) return { title: "Detail Mobil | Garazi" };
  return {
    title: `${model.name} - Detail & Perbandingan Dealer | Garazi`,
    description: `Lihat detail spesifikasi ${model.name}, kelebihan & kekurangan, perbandingan harga dealer, dan kontak langsung di Garazi.`,
  };
}

export default async function DetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const model = carModels.find((m) => m.id === id);
  if (!model) notFound();

  return (
    <>
      <Navbar scrolled />
      <main className="detail-main-wrapper" id="detailMain">
        <div className="container">
          <nav className="detail-breadcrumb" id="detailBreadcrumb">
            <a href="/">
              <i className="bi bi-house-door"></i> Beranda
            </a>
            <i className="bi bi-chevron-right separator"></i>
            <a href="/#katalog-model">Katalog Tipe Mobil</a>
            <i className="bi bi-chevron-right separator"></i>
            <span className="active-crumb">
              {model.brand} {model.name}
            </span>
          </nav>

          <div className="detail-container-card" id="detailPageContainer">
            <DetailClient model={model} />
          </div>

          <section className="section detail-recommended-section" id="recommendedSection">
            <div className="section-header">
              <h2 className="section-title">Tipe Mobil Lainnya</h2>
              <a href="/#katalog-model" className="view-all-btn">
                Lihat Semua Katalog <i className="bi bi-arrow-right"></i>
              </a>
            </div>
            <RecommendedGrid currentId={model.id} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}