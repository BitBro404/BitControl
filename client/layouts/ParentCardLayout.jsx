import PropTypes from "prop-types";
import PlayOnce from "../src/components/Animations";
const ParentCardLayout = ({ title, header, tools, component, icon }) => {
  return (
    <>
      <div className="card card-primary">
        <div className="card-header">
          <h3 className="card-title">{header}</h3>

          <div className="card-tools">{tools}</div>
        </div>

        <div className="card-body">
          <div
            className="col"
            style={{ alignContent: "center", alignSelf: "center" }}
          >
            <h4>{title}</h4>
          </div>
          <div className="row">
            <div className="col col-lg-3">
              <PlayOnce ICON={icon} />
            </div>
            <div className="col">{component}</div>
          </div>
        </div>
      </div>
    </>
  );
};

ParentCardLayout.propTypes = {
  title: PropTypes.string,
  header: PropTypes.string,
  tools: PropTypes.array,
  component: PropTypes.element,
  icon: PropTypes.object,
};

export default ParentCardLayout;
