import { prisma } from '@/lib/prisma';
import { BannerForm } from '@/components/admin/BannerForm';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Edit Banner | Admin',
};

export default async function EditBannerPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const banner = await prisma.banner.findUnique({
    where: { id: params.id }
  });

  if (!banner) {
    notFound();
  }

  return <BannerForm initialData={banner} />;
}
