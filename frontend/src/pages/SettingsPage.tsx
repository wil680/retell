import { Outlet } from "react-router";
import { PageLayout } from "../components/PageLayout";
import { SettingsNav } from "../components/SettingsNav";

export function SettingsPage() {
  return (
    <PageLayout nav={<SettingsNav />}>
      <Outlet />
    </PageLayout>
  );
}
