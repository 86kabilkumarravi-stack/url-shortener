export const LoadingState = ({ label = 'Loading' }) => (
  <div className="flex min-h-40 items-center justify-center text-sm text-muted-foreground">
    {label}...
  </div>
);
