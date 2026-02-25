import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  CardContent,
} from "@/components/ui/card";
import Link from "next/link";

const BBSCard = () => {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create product</CardTitle>
        <CardDescription>
          Deploy your new project in one-click.
        </CardDescription>
      </CardHeader>
      <CardContent>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa minima aliquam impedit qui, 
        perspiciatis quisquam ratione esse, fuga at et fugiat. Temporibus et consequuntur fugiat nobis recusandae, delectus animi mollitia!
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa minima aliquam impedit qui, 
        perspiciatis quisquam ratione esse, fuga at et fugiat. Temporibus et consequuntur fugiat nobis recusandae, delectus animi mollitia!
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa minima aliquam impedit qui, 
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Link href="/" className="text-blue-500">Read More</Link>
      </CardFooter>
    </Card>
  );
};

export default BBSCard;
