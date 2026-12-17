import inkjetPrinter1 from "../../assets/inkjet-printer-1.svg"
import phoneScanningQR from "../../assets/phone-scanning-qr.svg"
import arrow from "../../assets/arrow.svg"
import manUsingComputer from "../../assets/man-using-computer.svg"
import phoneInHandsScanningQR from "../../assets/phone-in-hands-scanning-qr.svg"
import inkjetPrinter2 from "../../assets/inkjet-printer-2.svg"
import FeatureCard from "../common/FeatureCard"
function Hero(){
    return(
        <>
            <div className="flex flex-col items-center lg:flex-row gap-10 justify-around p-4 sm:p-8">
                <div className="bg-blue-50 w-fit p-5 rounded-2xl flex flex-col gap-6">
                    <h1 className="text-2xl font-semibold">
                            Stop managing{" "}
                            <span className="text-green-500">WhatsApp</span>
                            <br/>
                            Start{" "}
                            <span className="text-blue-800">printing</span>
                            {" "}automatically.
                    </h1>
                    <div>
                        <p>The zero-commission automation tool for campus print shops.</p>
                        <p>Students scan, pay via UPI, and your Windows PC prints it instantly.</p>
                        <p>You do absolutely nothing.</p>
                    </div>
                    <div>
                        <button className="bg-blue-800 text-white py-2 px-4 rounded-xl font-medium cursor-pointer">Create Free Account</button>
                        <div className="text-gray-500 text-sm mt-2">“Setup takes not more than 5 minutes. No Credit Card required.”</div>
                    </div>
                </div>
                <div className="bg-blue-50 w-full max-w-85 sm:max-w-125 flex flex-row items-center justify-between rounded-full px-4 sm:px-8 py-2">
                    <img src={phoneScanningQR} alt="PhoneScanningQR" className="w-25 sm:w-30"/>
                    <img src={arrow} alt="Arrow" className="w-10 sm:w-20"/>
                    <img src={inkjetPrinter1} alt="Printer1" className="w-25 sm:w-30"/>
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-5 justify-around items-center md:items-start p-8">
                <FeatureCard 
                image={manUsingComputer}
                alt="ManUsingComputer"
                title="Ditch the WhatsApp Queue"
                text="Stop downloading PDFs manually and risking USB viruses on your main PC."
                />
                <FeatureCard
                image={phoneInHandsScanningQR}
                alt="PhoneInHandsUsingQR"
                title="Students Scan & Pay"
                text="Students scan your counter standee, upload their files, and pay directly via UPI."
                />
                <FeatureCard
                image={inkjetPrinter2}
                alt="Printer2"
                title="Instant Auto-Printing"
                text="Our lightweight Windows Agent catches the file and pushes it to your print spooler instantly."
                />
            </div>
        </>
    )
}

export default Hero