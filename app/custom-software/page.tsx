import { ServicePage, serviceMetadata } from '@/components/ServicePage';

export const metadata = serviceMetadata('custom-software');

export default function Page() {
  return <ServicePage slug="custom-software" />;
}
