import AdminLayout from "../components/admin/AdminLayout";
import ReduxProvider from "../store/ReduxProvider";
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function AdminLayoutWrapper({ children }) {
  return (
    <ReduxProvider>
      <div className={inter.className}>
        <AdminLayout>{children}</AdminLayout>
      </div>
    </ReduxProvider>
  );
}