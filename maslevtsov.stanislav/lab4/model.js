'use strict';

export class User {
  #id;
  #name;
  #friends;

  constructor(id, name, friends = []) {
    this.#id = id;
    this.#name = name;
    this.#friends = [...new Set(friends)];
  }

  get id() {
    return this.#id;
  }

  get name() {
    return this.#name;
  }

  get friends() {
    return [...this.#friends];
  }

  get friendCount() {
    return this.#friends.length;
  }

  addFriend(friendId) {
    if (this.#id === friendId) {
      throw new Error('User.addFriend: cannot add yourself as a friend');
    }

    if (!this.#friends.includes(friendId)) {
      this.#friends.push(friendId);
    }
  }

  removeFriend(friendId) {
    this.#friends = this.#friends.filter((id) => id !== friendId);
  }
}

export function groupUsersByFriendCount(users) {
  const result = {};
  for (const user of users) {
    (result[user.friendCount] ??= []).push(user);
  }

  return result;
}

export function getUniqueFriendIds(users) {
  const result = new Set();
  for (const user of users) {
    for (const friendId of user.friends) {
      result.add(friendId);
    }
  }

  return [...result];
}

export function getUsersWithCommonFriend(users, targetId) {
  const target = users.find((user) => user.id === targetId);
  if (!target) {
    return [];
  }

  const targetFriends = new Set(target.friends);

  return users.filter(
    (user) =>
      user.id !== targetId && user.friends.some((id) => targetFriends.has(id)),
  );
}

export function getUsersWithMoreFriendsThan(users, count) {
  return users.filter((user) => user.friendCount > count);
}

export function getUsersWithoutFriends(users) {
  return users.filter((user) => user.friendCount === 0);
}
