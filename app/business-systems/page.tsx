import { ServicePage, serviceMetadata } from '@/components/ServicePage';

export const metadata = serviceMetadata('business-systems');

export default function Page() {
  return <ServicePage slug="business-systems" />;
}
