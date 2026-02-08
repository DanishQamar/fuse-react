import Paper from '@mui/material/Paper';
import AuthJsForm from '@auth/forms/AuthJsForm';
import SignInPageTitle from '../ui/SignInPageTitle';

/**
 * The sign in page.
 */
function SignInPageView() {
	return (
		<div className="flex min-w-0 flex-auto flex-col items-center justify-center p-16">
			<Paper className="mx-auto flex w-full max-w-80 flex-col gap-8 rounded-xl p-8 shadow-sm sm:w-100 sm:p-12">
				<SignInPageTitle />

				<AuthJsForm formType="signin" />
			</Paper>
		</div>
	);
}

export default SignInPageView;
