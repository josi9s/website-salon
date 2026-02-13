import Image from "next/image";
import logoSvg from "../../../assets/logo.svg"
import Link from "next/link"
import whatsApp from "../../../assets/whatsapp.svg"

export default function Navbar() {
  return (
      <nav className="fixed top-0 left-0 w-full flex items-center h-20 bg-neutral-100 justify-between px-7 lg:relative lg:top-auto lg:left-auto">
          <div>
            <Link href="/" className="flex"> 
              <Image 
                src={logoSvg}
                alt="Logo Icon"
                className="max-w-14 max-h-14"
              /> 
              <div className="flex flex-col justify-center align-center items-center leading-none py-0 my-0">
                <p className="font-didot text-2xl leading-none">ANGELA</p>
                <p className="font-italiana text-xl leading-none">SALON</p>
              </div>
            </Link>   
          </div>

          <div className="ml-0 flex font-inria text-xl font-bold gap-20 mr-16">
            <Link href="/" className=" text-neutral-600 hover:text-neutral-950">HOME</Link>
            <Link href="/" className=" text-neutral-600 hover:text-neutral-950">SERVIÇOS</Link>
            <Link href="/" className=" text-neutral-600 hover:text-neutral-950">SOBRE MIM</Link>
            <Link href="/" className=" text-neutral-600 hover:text-neutral-950">CONTATO</Link>
          </div>

          <button className="bg-green-500 hover:bg-green-600 font-bold py-2 px-4 rounded-full transition size-14">
            <Image 
            src={whatsApp}
            alt="Whatsapp Icon"
            />
          </button>
      </nav>
  );
}
