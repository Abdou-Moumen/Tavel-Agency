import Heading from "../../ui/Heading.jsx";
import Row from "../../ui/Row.jsx";

import CreateEmailForm from "./CreateEmailForm.jsx";

const EmailCreate = () => {
    return (
        <>
            <Heading as="h1">Create Email</Heading>

            <Row>

                <CreateEmailForm/>
            </Row>

        </>
    );
}

export default EmailCreate;