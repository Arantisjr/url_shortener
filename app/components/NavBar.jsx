import Link from "next/link"
import Button from "./Button"


export default function NavBar() {
    return(
        <>
        <div className=" flex justify-between items-center">
            <div className="flex gap-[2rem] items-center ">
                <Link href={'/'}>
                <div className="text-3xl font-bold text-[var(--bold-color)]  ">
                    Shortly
                </div>
                </Link>
                <ul className="flex gap-[2rem] items-center text-[var(--color-text)">
                    <Link href={'/'}>
                    <li>Features</li>
                    </Link>
                      <Link href={'/'}>
                    <li>Pricing</li>
                    </Link>
                   <Link href={'/'}>
                    <li>Resources</li>
                    </Link>
                </ul>
            </div>
            <div className="flex gap-[2rem] items-center">
                <div className="">
                    Login
                </div>
                <div className="">
                    <Button button_words={'Sign Up'} />
                </div>
            </div>
        </div>
        
        </>
    )
}