import React from "react";

const MatchCard = ({ match, onClick }) => {
  return (
    <div
      onClick={() => onClick(match.user.id)}
      className="flex items-center border rounded-lg p-4 cursor-pointer hover:shadow-lg transition"
    >
      <img
        src={match.user.photos[0] || "/default-avatar.png"}
        alt={match.user.profile.name}
        className="w-16 h-16 rounded-full mr-4 object-cover"
      />
      <div>
        <h3 className="font-semibold">{match.user.profile.name}</h3>
        <p className="text-gray-500">{match.user.profile.city || ""}</p>
      </div>
    </div>
  );
};

export default MatchCard;
