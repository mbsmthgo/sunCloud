import {InputGroup, InputGroupAddon, InputGroupInput} from "../components/ui/input-group.tsx";
import {IoSearchOutline} from "react-icons/io5";
import {VscSettings} from "react-icons/vsc";
import {PiBellRingingThin, PiGearSixThin} from "react-icons/pi";
import AppSidebar from "../components/AppSidebar.tsx";
import {SidebarProvider} from "../components/ui/sidebar.tsx";
import {appName} from "../utils.ts";

export default function Home() {
    return (
        <div className="flex h-screen bg-gray-100">
            <SidebarProvider>
                <AppSidebar/>

            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="h-20 bg-white flex items-center justify-between px-8">
                    <div>
                        <div>
                            <h1 className="text-xl font-medium">My Files</h1>
                            <p><span className="text-sky-500">Dashboard</span> / My files</p>
                        </div>
                    </div>
                    <div className="w-96">
                        <InputGroup className="w-full bg-gray-100 border-none rounded-xl p-2">
                            <InputGroupInput placeholder={`Search in ${appName}`}/>
                            <InputGroupAddon>
                                <IoSearchOutline/>
                            </InputGroupAddon>
                            <InputGroupAddon align="inline-end">
                                <VscSettings className="cursor-pointer"/>
                            </InputGroupAddon>
                        </InputGroup>
                    </div>
                    <div className="flex items-start gap-6">
                        <div className="bg-sky-100 rounded-full p-3">
                            <PiGearSixThin className="text-xl"/>
                        </div>
                        <div className="bg-sky-100 rounded-full p-3">
                            <PiBellRingingThin className="text-xl"/>
                        </div>
                        <div className="flex gap-4">
                            <img src="/src/assets/userPhoto.png" alt="User Photo"
                                 className="size-11 bg-sky-100 rounded-full"/>
                            <div className="flex flex-col">
                                <h2 className="text-lg font-medium">Sesilia</h2>
                                <p className="-mt-0.5 text-gray-500 text-sm">User</p>
                            </div>
                        </div>
                    </div>
                </header>
                <section>

                </section>
            </main>
            </SidebarProvider>
        </div>
    )
}