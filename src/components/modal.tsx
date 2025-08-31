import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/outline"; // gunakan heroicons

type ModalProps = {
  isOpen: boolean;
  type: "success" | "error";
  message: string;
  onClose: () => void;
};

export default function Modal({ isOpen, type, message, onClose }: ModalProps) {
  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="fixed inset-0 z-50" onClose={onClose}>
        <div className="min-h-screen px-4 text-center">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
          </Transition.Child>

          <span className="inline-block h-screen align-middle" aria-hidden="true">&#8203;</span>

          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-90"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-90"
          >
            <div
              className={`inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform shadow-2xl rounded-xl border
                ${type === "success" ? "border-green-300" : "border-red-300"}
                bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-700
                backdrop-blur-md
              `}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                {type === "success" ? (
                  <CheckCircleIcon className="h-16 w-16 text-green-500 animate-bounce" />
                ) : (
                  <XCircleIcon className="h-16 w-16 text-red-500 animate-pulse" />
                )}
              </div>

              {/* Title */}
              <Dialog.Title
                as="h3"
                className={`text-xl font-bold text-center mb-2 ${
                  type === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {type === "success" ? "Success!" : "Error!"}
              </Dialog.Title>

              {/* Message */}
              <div className="mt-2 text-center">
                <p className="text-gray-700 dark:text-gray-200">{message}</p>
              </div>

              {/* Button */}
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium"
                  onClick={onClose}
                >
                  Close
                </button>
              </div>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
