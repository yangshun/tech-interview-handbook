import { EnvelopeIcon } from '@heroicons/react/24/outline';

export default function Contact() {
  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg mx-auto md:max-w-none md:grid md:grid-cols-2 md:gap-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Have feedback or questions?
          </h2>
          <div className="mt-3">
            <p className="text-lg text-gray-500">
              If you have any feedback or questions, feel free to email us! We
              will get back to you as soon as possible.
            </p>
          </div>
          <div className="mt-9">
            <div className="mt-6 flex">
              <div className="shrink-0">
                <EnvelopeIcon
                  className="h-6 w-6 text-gray-400"
                  aria-hidden="true"
                />
              </div>
              <div className="ml-3 text-base text-gray-500">
                <p>
                  <a
                    className="text-indigo-500 hover:underline"
                    href="mailto:contact@techinterviewhandbook.org">
                    contact@techinterviewhandbook.org
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
