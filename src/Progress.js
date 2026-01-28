import PropTypes from "prop-types";

const ProgressBar = ({ totalQuestions, currentQuestion }) => {
  const value =
    totalQuestions > 0 ? (currentQuestion / totalQuestions) * 100 : 0;

  return (
    <div className="progress-wrapper">
      <progress max="100" value={value} />
      <span className="progress-text">{Math.round(value)}%</span>
    </div>
  );
};

ProgressBar.propTypes = {
  currentQuestion: PropTypes.number.isRequired,
  totalQuestions: PropTypes.number.isRequired,
};

ProgressBar.defaultProps = {
  totalQuestions: 5,
};

export default ProgressBar;
