import React from "react";

export interface UserCardProps {
  name: string;
  age: number;
  email: string;
  description: string;
}

export const UserCard: React.FC<UserCardProps> = ({
  name,
  age,
  email,
  description,
}) => {
  return (
    <div className="max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Header: Avatar, Name, and Age */}
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-lg font-bold text-gray-900">{name}</h2>
            <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
              {age} yrs
            </span>
          </div>
          <a
            href={`mailto:${email}`}
            className="block truncate text-sm text-indigo-600 hover:underline"
          >
            {email}
          </a>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-4 border-gray-100" />

      {/* Description */}
      <p className="text-sm leading-relaxed text-gray-600">{description}</p>
    </div>
  );
};
