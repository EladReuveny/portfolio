import { createRootRoute, ErrorComponent, Outlet } from "@tanstack/react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import NotFoundPage from "../components/NotFoundPage";

export const Route = createRootRoute({
  component: RootLayout,
  errorComponent: ({ error }) => <ErrorComponent error={error} />,
  notFoundComponent: NotFoundPage,
});

function RootLayout() {
  return (
    <>
      <Header />

      <main className="mt-16">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
