import { GithubUser, LocalGitHubUser } from "types";

export const extractLocalUser = (user: GithubUser): LocalGitHubUser => ({
    login: user.login,
    id: user.id,
    avatar: user.avatar_url,
    name: user.name,
    company: user.company,
    blog: user.blog,
    email: user.email,
    bio: user.bio,
    twitter: user.twitter_username,
    repos: user.public_repos,
    followers: user.followers,
    following: user.following,
    created: user.created_at,
    location: user.location,
})