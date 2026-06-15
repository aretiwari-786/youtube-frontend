import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getChannelProfile } from "../services/channelService";

function Channel() {
    const { username } = useParams();

    const [channel, setChannel] =
        useState(null);

    useEffect(() => {
        fetchChannel();
    }, [username]);

    const fetchChannel = async () => {
        try {
            const res =
                await getChannelProfile(
                    username
                );

            setChannel(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    if (!channel) {
        return <h1>Loading...</h1>;
    }

    return (
        <div className="p-6">

            <img
                src={channel.coverImage}
                alt="cover"
                className="w-full h-48 object-cover rounded"
            />

            <div className="mt-4 flex items-center gap-4">

                <img
                    src={channel.avatar}
                    alt="avatar"
                    className="w-24 h-24 rounded-full"
                />

                <div>
                    <h1 className="text-3xl font-bold">
                        {channel.fullName}
                    </h1>

                    <p>
                        @{channel.username}
                    </p>

                    <p>
                        Subscribers:{" "}
                        {
                            channel.subscribersCount
                        }
                    </p>

                    <p>
                        Following:{" "}
                        {
                            channel.channelsSubscribedToCount
                        }
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Channel;