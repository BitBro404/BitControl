import { useEffect, useRef } from "react";
import { Player } from "@lordicon/react";
import PropTypes from "prop-types";
export default function PlayOnce({ ICON }) {
  const playerRef = useRef(null);

  useEffect(() => {
    playerRef.current?.playFromBeginning();
  }, []);

  return <Player ref={playerRef} icon={ICON} size={100} />;
}

PlayOnce.propTypes = {
  ICON: PropTypes.object.isRequired,
};
