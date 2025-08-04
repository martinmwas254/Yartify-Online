'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { EditProfileDialog } from '@/components/edit-profile-dialog';
import { DeleteAccountDialog } from '@/components/delete-account-dialog';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';

const mockOrders = [
  { id: 'YRN-00124', date: '2023-10-25', total: 78.5, status: 'Shipped' },
  { id: 'YRN-00119', date: '2023-09-12', total: 42.0, status: 'Delivered' },
  { id: 'YRN-00105', date: '2023-07-01', total: 112.75, status: 'Delivered' },
];

export default function ProfilePage() {
  const { user, setUser, isAuthenticated } = useAuth();
  const router = useRouter();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const handleProfileUpdate = (data: { name: string; avatarUrl: string }) => {
    if(user) {
      setUser({
        ...user,
        name: data.name,
        avatarUrl: data.avatarUrl,
        initials: data.name.split(' ').map(n => n[0]).join(''),
      });
    }
  };

  const handleDeleteAccount = () => {
    console.log('Account deleted (simulation)');
    // In a real app, you would also call your backend to delete the user data
    // and then call logout() from auth context.
  };
  
  if (!user) {
    // Or a loading spinner
    return null;
  }

  return (
    <>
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
                  <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="woman portrait" />
                  <AvatarFallback>{user.initials}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-2xl font-headline">{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button variant="outline" onClick={() => setIsEditDialogOpen(true)}>Edit Profile</Button>
                <Button variant="destructive" onClick={() => setIsDeleteDialogOpen(true)}>Delete Account</Button>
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

      <EditProfileDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        user={user}
        onUpdate={handleProfileUpdate}
      />
      <DeleteAccountDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleDeleteAccount}
      />
    </>
  );
}
