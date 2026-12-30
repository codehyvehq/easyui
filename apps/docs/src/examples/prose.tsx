import { Prose } from '@codehyve/easyui';

const Demo = () => (
    <Prose>
        <h2>What we keep</h2>
        <p>
            We keep the name and address you sign up with, and a record of your payments.{' '}
            <a href="#more">Read how long</a>.
        </p>
        <ul>
            <li>Invoices, for as long as the law asks</li>
            <li>Messages, for two years</li>
        </ul>
        <blockquote>You can ask for a copy of it all at any time.</blockquote>
    </Prose>
);

export default Demo;
