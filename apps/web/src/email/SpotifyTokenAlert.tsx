import { Body, Container, Head, Heading, Html, Preview, Text, Hr } from 'react-email';

type SpotifyTokenAlertProps = {
	reason: string;
};

const SpotifyTokenAlert = ({ reason }: SpotifyTokenAlertProps) => {
	return (
		<Html>
			<Head />
			<Preview>Now playing and listening stats are hidden until you reconnect it</Preview>
			<Body>
				<Container>
					<Heading as="h1">Spotify is disconnected from your website</Heading>
					<Hr />
					<Text>
						Spotify rejected the site&apos;s saved credentials ({reason}). Now playing
						and listening stats won&apos;t show until you reconnect it.
					</Text>
					<Text>
						<strong>To reconnect:</strong> run{' '}
						<code>pnpm --filter web spotify:auth</code> in the repo, sign in to Spotify,
						and save the new SPOTIFY_REFRESH_TOKEN in Railway and Infisical.
					</Text>
					<Text>
						Spotify ends every sign-in after six months, so expect this about twice a
						year.
					</Text>
				</Container>
			</Body>
		</Html>
	);
};

export default SpotifyTokenAlert;
