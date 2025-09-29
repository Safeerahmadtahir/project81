import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Welcome to Our Website</h1>
      <Image
        src="/"
        alt=""
        width={200}
        height={50}
        className="mb-8"
      />
      <p className="text-lg text-gray-700 text-center max-w-md mb-8">
    
      </p>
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

export default Home;
