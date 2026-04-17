import ResetPasswordForm from "@/components/forms/ResetPasswordForm";

type Props = {
  searchParams: Promise<{ token?: string }>;
};

export default async function ResetPasswordPage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4">
      <ResetPasswordForm token={params.token} />
    </main>
  );
}
