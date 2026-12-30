import { KeyFigure, KeyFigures, StatDelta } from '@codehyve/easyui';

const Demo = () => (
    <KeyFigures>
        <KeyFigure name="Users" value="3,912" href="#users">
            <StatDelta trend="up">148 new in 30 days</StatDelta>
        </KeyFigure>
        <KeyFigure name="Workspaces" value="1,284" href="#workspaces">
            <StatDelta trend="up">41 new in 30 days</StatDelta>
        </KeyFigure>
        <KeyFigure name="Paying" value="862">
            67% of workspaces
        </KeyFigure>
        <KeyFigure name="Received" value="$48,290">
            In March
        </KeyFigure>
    </KeyFigures>
);

export default Demo;
