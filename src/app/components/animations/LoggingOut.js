import Image from 'next/image'
import logo from '@/public/logo.svg'
export default function LoggingOut() {
    return (
        <div className="flex flex-col justify-center items-center space-y-3 animate-pulse">
            <Image src={logo} alt="logo" width={"auto"} height={"auto"} />
            <p className="text-primary-950 font-semibold">
                Logging you out...
            </p>
        </div>
    )
}