import Image from "next/image";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Contact Us</h1>
      <p className="text-lg text-gray-700 text-center max-w-2xl mb-8">
        Get in touch with us. We would love to hear from you.
      </p>
      <div className="mb-8">
        <p className="text-gray-600">safeerahmadtahir25@.com</p>
        <p className="text-gray-600">Phone: (123) 456-7890</p>
      </div>
      <Image
        src="/meri.jpg"
        alt="Safeer Rajput"
        width={150}
        height={150}
        className="rounded-full mb-6"
      />
      <p className="text-base text-gray-600 text-center max-w-lg">
        My name is Safeer Rajput. I am a passionate learner who is exploring modern technologies like Next.js, TypeScript, and Tailwind CSS. I enjoy creating clean and professional web projects while improving my programming skills step by step.
      </p>
    </div>
  );
};

export default Contact;