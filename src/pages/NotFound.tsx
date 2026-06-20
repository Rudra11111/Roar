import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/roar/Layout";

const NotFound = () => {
  const location = useLocation();
  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="flex min-h-[80vh] items-center justify-center px-6">
        <div className="text-center">
          <p className="font-display text-[140px] leading-none text-primary">404</p>
          <h1 className="mt-2 font-display text-3xl text-foreground md:text-5xl">Page Not Found</h1>
          <p className="mt-4 text-muted-foreground">The page you're looking for doesn't exist.</p>
          <Link
            to="/"
            className="mt-8 inline-block rounded-sm bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-button hover:shadow-red-strong"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
