
import Link from 'next/link';

export default function LeetcodeCard() {
  const imageUrl =
    'https://leetcard.jacoblin.cool/Samar3007?theme=light&font=Cutive%20Mono&ext=heatmap&cache=0';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        marginTop: '10px',
        padding: '0 1rem',
      }}
    >
      <Link
        href="https://leetcode.com/Samar3007/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: '100%',
          maxWidth: '700px',
        }}
      >
        <img
          src={imageUrl}
          alt="LeetCode Statistics and Activity Heatmap"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
          }}
        />
      </Link>
    </div>
  );
}
