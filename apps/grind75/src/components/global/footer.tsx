export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="mx-auto py-12 px-4 sm:px-6 md:flex md:items-center md:justify-between lg:px-8">
        <div className="mt-8 md:mt-0 md:order-1">
          <p className="text-base text-gray-400">
            &copy; {new Date().getFullYear()} Tech Interview Handbook. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
