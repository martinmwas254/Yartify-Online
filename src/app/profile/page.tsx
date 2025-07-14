
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const mockUser = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  initials: 'JD',
  avatarUrl: 'https://placehold.co/100x100.png',
};

const mockOrders = [
  { id: 'YRN-00124', date: '2023-10-25', total: 78.50, status: 'Shipped' },
  { id: 'YRN-00119', date: '2023-09-12', total: 42.00, status: 'Delivered' },
  { id: 'YRN-00105', date: '2023-07-01', total: 112.75, status: 'Delivered' },
];

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-2 text-5xl font-headline text-primary">My Profile</h1>
        <p className="text-lg text-foreground/80">
          View and manage your account details and order history.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} data-ai-hint="woman portrait" />
                <AvatarFallback>{mockUser.initials}</AvatarFallback>
              </Avatar>
              <CardTitle className="text-2xl font-headline">{mockUser.name}</CardTitle>
              <CardDescription>{mockUser.email}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <Button variant="outline">Edit Profile</Button>
                <Button variant="destructive">Log Out</Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Order History</CardTitle>
                    <CardDescription>
                        Review your past purchases.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockOrders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.date}</TableCell>
                                <TableCell>${order.total.toFixed(2)}</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant={order.status === 'Shipped' ? 'secondary' : 'default'}>{order.status}</Badge>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
