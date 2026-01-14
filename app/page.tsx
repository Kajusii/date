"use client";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import Snowfall from "react-snowfall";
import { TypeAnimation } from "react-type-animation";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
const Page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <Snowfall />
      <div className="justify-center">
        <div className="w-full max-w-sm">
          <Card className="w-full max-w-sm border-pink-400 rounded-xl shadow-lg">
            <div className=" flex justify-center align-center gap-70">
              <Heart fill="red" stroke="red" />
              <Heart fill="red" stroke="red" />
            </div>
            <CardHeader className="flex justify-center">
              <CardAction>
              <img
  src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWVlNnJtanhwZXlzcmkzZ3Z3ajgyMWNhMDg1OWJjNXMwcjdsejRzYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/wNk71OcVtOPncxNHVT/giphy.gif"
  alt="heart sticker"
  className="w-24 h-24"
/>

              </CardAction>
            </CardHeader>
            <CardContent>
              <form>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <TypeAnimation
                      sequence={[
                        // Same substring at the start will only be typed out once, initially
                        "Хүндэт Энхжин тантай өвлийн хамгийн гоё өдрийг цугтаа өнгөрүүлж болохуй хэмээн урьж байна.",
                        1000, // wait 1s before replacing "Mice" with "Hamsters"
                      ]}
                      wrapper="span"
                      speed={50}
                      style={{ fontSize: "2", display: "inline-block" }}
                      repeat={Infinity}
                    />
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <div className="flex gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-red-500 text-white hover:bg-red-600"  >
                      татгалцах
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>why ve?</DialogTitle>
                      <DialogDescription>zo zo</DialogDescription>
                    </DialogHeader>
                    <DialogFooter></DialogFooter>
                  </DialogContent>
                </Dialog>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-green-500 text-white hover:bg-green-600">
                      Зөвшөөрөх
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>
                        Урилга хүлээж авсанд баярлаа царайлгаа.
                      </DialogTitle>
                      <DialogDescription>
                        1сарын21 өдөр 11цагт багшийн дээд урд уулзая дулаан
                        хувцаслаарай хөөрхнөө.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter></DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default Page;
 
 