import { type SanityConfig } from '@sanity/sdk';
import { SanityApp } from '@sanity/sdk-react';
import { Flex, Spinner } from '@sanity/ui';
import { Feedback } from './Feedback';
import { SanityUI } from './SanityUI';
import { FeedbackEvents } from './FeedbackEvents';

function App() {
    // apps can access many different projects or other sources of data
    const sanityConfigs: SanityConfig[] = [
        {
            projectId: '4kbfqbj8',
            dataset: 'production',
        },
    ];

    function Loading() {
        return (
            <Flex justify="center" align="center" width="100vw" height="fill">
                <Spinner />
            </Flex>
        );
    }

    return (
        <SanityUI>
            <SanityApp config={sanityConfigs} fallback={<Loading />}>
                <Feedback />
                <FeedbackEvents />
            </SanityApp>
        </SanityUI>
    );
}

export default App;
