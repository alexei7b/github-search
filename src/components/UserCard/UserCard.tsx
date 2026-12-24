
import { UserStatProps, UserStat } from 'components/UserStat';
import { UserTitle } from 'components/UserTitle';
import { UserInfo } from 'components/UserInfo';
import { LocalGitHubUser } from 'types';
import styles from './UserCard.module.scss';

interface UserCardProps extends LocalGitHubUser { }

export const UserCard = (props: UserCardProps) => {

  const hasBio = Boolean(props.bio);
  const bioClassName = hasBio
    ? styles.bio
    : `${styles.bio} ${styles.empty}`

  const bioText = props.bio || 'This profile has no bio';

  return (
    <div className={styles.userCard}>
      <img src={props.avatar} alt={props.login} className={styles.avatar} />

      <UserTitle
        created={props.created}
        login={props.login}
        name={props.name}
      />
      <p className={bioClassName}>
        {bioText}
      </p>
      <UserStat
        repos={props.repos}
        following={props.following}
        followers={props.followers}
      />
      <UserInfo
        blog={props.blog}
        company={props.company}
        twitter={props.twitter}
        location={props.location}
      />
    </div>
  );
}
