import Image from "next/image";
import "../../globals.css";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid grid-cols-2 gap-16 bg-[#fffdf6] items-center justify-between h-[100vh] ">
      <div className="flex  items-center justify-end  h-full ">{children}</div>
      <div className="w-2xl h-2xl flex items-center justify-start">
        <Image
          src="/auth.png"
          alt="auth-bg"
          width={1000}
          height={1000}
          className="w-full h-full "
        />
      </div>
    </div>
  );
}
