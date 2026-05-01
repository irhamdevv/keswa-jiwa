import logoKeswa from "../assets/img/logo-keswa.avif";


export default function AppLayout({ children }) {
  return (
    <div className="h-screen w-full max-w-md mx-auto bg-gray-100 flex flex-col shadow-xl">

      {/* Top Bar */}
      <div className="bg-white px-4 py-3 shadow-sm text-center font-semibold text-lg font-normal font-['exo']">

        {/* <img src={logoKeswa} width={100} /> */}

        <div> Beranda </div>
        {/* <div style={{lineHeight:"110%"}}>Skrining, Konseling Online Kesehatan Jiwa <br/>
        RSUD H. Moh. Ruslan Kota Mataram </div> */}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {children}
      </div>



    </div>
  )
}