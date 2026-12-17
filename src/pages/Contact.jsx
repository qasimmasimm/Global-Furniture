import {
  CameraIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

export default function Contact() {
  const phone = "923160486117";

  return (
    <div className="min-vh-100 py-3 py-md-4">
      <div className="container py-4 py-md-5">
        <div className="mx-auto contact-wrapper">
          <div className="mb-5">
            <h1 className="fw-normal mb-3 font-serif contact-heading">
              We'd love to hear from you.
            </h1>

            <p className="small lh-lg mb-0 contact-subtitle">
              Whether you have a question about our furniture, need help
              choosing the right piece, or are looking for something customized,
              we're here to help. Get in touch with our team through any of the
              channels below.
            </p>
          </div>

          <hr className="opacity-25 mb-5" />

          <div className="row g-5 mb-5">
            <div className="col-12 col-md-6">
              <h2 className="fw-normal mb-3 font-serif contact-subheading">
                Let's talk furniture.
              </h2>

              <p className="small text-secondary lh-lg mb-4">
                Our team is available to assist you with product inquiries,
                custom furniture orders, pricing, and general questions.
              </p>

              <div className="mb-4">
                <p className="small text-secondary mb-1">Phone / WhatsApp</p>

                <a
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none d-inline-flex align-items-center brand-text"
                >
                  <span className="fw-medium">0316 0486117</span>
                  <span className="small text-secondary ms-2">
                    Chat on WhatsApp ↗
                  </span>
                </a>
              </div>

              <div className="mb-4">
                <p className="small text-secondary mb-1">Our Address</p>
                <p className="small mb-0 brand-text">
                  80 Feet Road, Margzar Colony, Sabzazar, Lahore, Pakistan
                  54782.
                </p>
              </div>

              <div>
                <p className="small text-secondary mb-1">Custom Furniture</p>
                <p className="small mb-0 brand-text">
                  Contact us to discuss your ideas, materials, dimensions, and
                  custom requirements.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <h2 className="fw-normal mb-3 font-serif contact-subheading">
                Explore our world.
              </h2>

              <p className="small text-secondary lh-lg mb-4">
                Discover our furniture collections, explore new designs, and
                stay connected with the latest updates from Global Furniture.
              </p>

              <div className="d-flex flex-column gap-3">
                <a
                  href="https://www.instagram.com/globl_furniture/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center gap-3 text-decoration-none brand-text"
                >
                  <CameraIcon width={21} height={21} />
                  <span className="small">Instagram ↗</span>
                </a>

                <a
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center gap-3 text-decoration-none brand-text"
                >
                  <ChatBubbleLeftRightIcon width={21} height={21} />
                  <span className="small">WhatsApp ↗</span>
                </a>
              </div>
            </div>
          </div>

          <hr className="opacity-25 mb-5" />

          <div className="text-center py-3">
            <p className="small text-uppercase mb-2 contact-eyebrow">
              A Note from Global Furniture
            </p>
            <p className="mx-auto small lh-lg mb-0 contact-note">
              Every piece of furniture brings comfort and character to a space.
              Thank you for considering Global Furniture to be part of your home
              or workplace.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
